import Header from './components/Header'
import Results from './components/Results'
import UserInput from './components/UserInput'
import { useState } from 'react'
import { calculateInvestmentResults } from './util/investment'

function App() {
  const [ investmentDetails , setInvestmentDetails ] = useState( {
    initialInvestment : 1000.00,
    annualInvestment : 100.00,
    expectedReturn: 6.00,
    duration : 10,
  });
  const updateInvestmentDetails = ( investmentKey , investmentValue ) => {
    setInvestmentDetails(
      (previousInvestMent) => {
        const newInvestmentDetails = {
          ...previousInvestMent,
          [investmentKey] : +investmentValue
        }
        return newInvestmentDetails;
      }
    )
  }
  return (
    <>
    <Header />
    <UserInput investmentDetails = {investmentDetails} updateInvestmentDetails = {updateInvestmentDetails}  />
    {
      (investmentDetails.duration < 1) ? 
      <div className='center'> The duration needs to be greater than 0 years</div>
      :
      <Results investmentDetails = {investmentDetails} results = { calculateInvestmentResults(investmentDetails) }/>
    }
    
    </>
  )
}

export default App
