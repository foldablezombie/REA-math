import Lean
-- import here

-- Export types from Lean's own environment. Only print reversed order notation
-- if elaborating it with the same operands yields a definitionally equal Prop.
open Lean Meta in
private def reviewType (ty : Lean.Expr) : Lean.MetaM (String × Array (String × String)) := do
  let printed := (← ppExpr ty).pretty
  forallTelescope ty fun xs goal => do
    let mut forms := #[]
    for p in (← xs.mapM inferType).push goal do
      let some op := p.getAppFn.constName? | continue
      let some rev := [(``LE.le, ``GE.ge), (``GE.ge, ``LE.le), (``LT.lt, ``GT.gt), (``GT.gt, ``LT.lt)].lookup op | continue
      let args := p.getAppArgs
      if args.size != 4 || !args[2]!.isFVar || !args[3]!.isFVar then continue
      try
        let q ← mkAppM rev #[args[3]!, args[2]!]
        if ← isDefEq p q then
          forms := forms.push ((← ppExpr p).pretty, (← ppExpr q).pretty)
      catch _ => pure ()
    return (printed, forms)

open Lean in
run_cmd do
  let modules : Array String := #[] -- modules here
  let root := "TARGET_HERE".toName
  let env ← getEnv
  let some _ := env.find? root | throwError "Unknown declaration {root}"
  let axioms ← collectAxioms root
  IO.println ("RTP-AX " ++ (toJson (axioms.map fun x => x.toString)).compress)
  let localName := fun (n : Name) =>
    match env.getModuleIdxFor? n with
    | none => false
    | some idx => modules.contains env.header.moduleNames[idx.toNat]!.toString
  let mut seen : NameSet := {}
  let mut todo := [root]
  while !todo.isEmpty do
    let some n := todo.head? | break
    todo := todo.drop 1
    if seen.contains n then continue
    seen := seen.insert n
    let some ci := env.find? n | throwError "Missing constant {n}"
    let used := ci.getUsedConstantsAsSet.toList.filter localName
    let types := ci.type.getUsedConstantsAsSet
    let values := match ci.value? (allowOpaque := true) with
      | some v => v.getUsedConstantsAsSet
      | none => ({} : NameSet)
    let role := fun (k : Name) =>
      if types.contains k then (if values.contains k then "TV" else "T")
      else if values.contains k then "V" else "combined"
    let name := fun (k : Name) => (privateToUserName? k).getD k |>.toString
    if ci.isTheorem then
      let view ← Elab.Command.liftTermElabM (reviewType ci.type)
      IO.println ("RTP-TYPE " ++ (toJson (name n, view)).compress)
    IO.println ("RTP-EDGE " ++ (toJson (name n, used.map name)).compress)
    IO.println ("RTP-ROLES " ++ (toJson (name n, used.map fun k => (name k, role k))).compress)
    todo := used ++ todo
