const UserInput = ({ investmentDetails,
    updateInvestmentDetails }) => (
    <section id="user-input">
        <div className="input-group">
            <p>
                <label>Initial Investment</label>
                <input value = {investmentDetails.initialInvestment} type="number" required onChange={(e) => updateInvestmentDetails( 'initialInvestment' , e.target.value ) }/>
            </p>
            <p>
                <label>Annual Investment</label>
                <input value = {investmentDetails.annualInvestment} type="number" required onChange={(e) => updateInvestmentDetails( 'annualInvestment' , e.target.value ) }/>
            </p>
        </div>
        <div className="input-group">
            <p>
                <label>Expected Return</label>
                <input value = {investmentDetails.expectedReturn} type="number" required onChange={(e) => updateInvestmentDetails( 'expectedReturn' , e.target.value ) } />
            </p>
            <p>
                <label>Duration</label>
                <input value = {investmentDetails.duration} type="number" required onChange={(e) => updateInvestmentDetails( 'duration' , e.target.value ) } />
            </p>
        </div>
    </section>
);

export default UserInput;