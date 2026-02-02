import { formatter } from '../util/investment'
const Results = ({ investmentDetails,
    results }) => {
    return (
        <table id="result">
            <thead>
                <tr>
                    <th>Year</th>
                    <th>Investment Value</th>
                    <th>Interest (Year)</th>
                    <th>Total Interest</th>
                    <th>Invested Capital</th>
                </tr>
            </thead>
            <tbody>
                {
                    results.map((result) => {
                        const investmentValue = result.year * result.annualInvestment;
                        const totalInterest = result.valueEndOfYear - (result.annualInvestment * result.year) - investmentDetails.initialInvestment;
                        return (<tr key={result.year}>  
                            <td> {result.year} </td> 
                            <td> {formatter.format( investmentValue )} </td>
                            <td> {formatter.format( result.interest )} </td>
                            <td> {formatter.format( totalInterest )} </td>
                            <td> {formatter.format( result.annualInvestment * result.year )} </td>
                        </tr>)
                    })
                }
            </tbody>
        </table>
    )
}

export default Results;