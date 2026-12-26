import Lean
-- import here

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
    let some ci := env.checked.get.find? n | throwError "Missing constant {n}"
    let used := ci.getUsedConstantsAsSet.toList.filter localName
    let name := fun (k : Name) => (privateToUserName? k).getD k |>.toString
    IO.println ("RTP-EDGE " ++ (toJson (name n, used.map name)).compress)
    todo := used ++ todo
