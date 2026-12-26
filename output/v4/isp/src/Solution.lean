  
                                                       
                                                                   
                                   
  
import Statement
import Minimal.Main

   
                                                                                                        
  

namespace Solution

open Statement

                                  
theorem onL2 : OnL2 :=
  IspMinimal.exists_no_invariant_subspace

                                                                                          
theorem not_ISP : ¬ ISP := by
  intro h
  obtain ⟨T, hT⟩ := IspMinimal.exists_no_invariant_subspace
  have := IspMinimal.ℓ2_separable
  obtain ⟨M, h1, h2, h3, h4⟩ := h L2 IspMinimal.ℓ2_not_finiteDimensional T
  rcases hT M h1 h4 with h | h
  · exact h2 h
  · exact h3 h

                            
theorem hilbert_space_form : HilbertSpaceForm :=
  IspMinimal.theorem

end Solution
