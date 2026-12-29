import Std
                                                                    
                                                                        
                                                      
namespace SmallPalette

def bit (u colour : Nat) : Nat :=
  if colour = (u / 4 + 1) % 3 then u % 2 else (u / 2) % 2

def edge (matchBits : Bool) (u v : Nat) : Nat :=
  let i := u / 4
  let j := v / 4
  if i = j then
    if u % 2 != v % 2 then (i+1) % 3 else (i+2) % 3
  else if !matchBits || bit u j == bit v i then j else i

def triples := (List.range 12).flatMap fun u =>
  ((List.range 12).filter (u < ·)).flatMap fun v =>
    ((List.range 12).filter (v < ·)).map fun w => (u,v,w)

def violations (on : Bool) := triples.filter fun (u,v,w) =>
  edge on u v == edge on u w && edge on u w == edge on v w

#eval (triples.length, (violations false).length, (violations true).length)
#eval (violations false).take 1

set_option maxRecDepth 8192
set_option maxHeartbeats 2000000
theorem count_all : triples.length = 220 := by decide +kernel
theorem no_monochromatic : violations true = [] := by decide +kernel
theorem naive_count : (violations false).length = 40 := by decide +kernel
#print axioms count_all
#print axioms naive_count
#print axioms no_monochromatic
end SmallPalette
