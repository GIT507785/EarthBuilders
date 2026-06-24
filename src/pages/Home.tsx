import Audience from "../Components/Audience"
import DefinePhase from "../Components/DefinePhase"
import EmphatizePhase from "../Components/EmphatizePhase"
import Fidelity from "../Components/Fidelity"
import Hero from "../Components/Hero"
import Statement from "../Components/Statement"

const Home = () => {
  return (
    <div>
        <Hero/>
        <Statement/>
        <Audience/>
        <EmphatizePhase/>
        <DefinePhase/>
       <Fidelity/>
    </div>
  )
}

export default Home