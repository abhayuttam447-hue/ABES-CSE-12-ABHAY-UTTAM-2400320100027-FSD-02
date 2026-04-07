// make a radio button with dropdown radio for gender and dropsown for states of india for ppprox 3 and also give me that which gender and states is choose
import React, { useState } from 'react';

const App = () => { 
  const [gender, setGender] = useState('');
  const [state, setState] = useState('');

  const handleGenderChange = (event) => {
    setGender(event.target.value);
  };

  const handleStateChange = (event) => {
    setState(event.target.value);
  };

  return (
    <div>   
      <h1>Select Gender and State</h1>
      <div>
        <label>
          <input
            type="radio"  
            value="Male"
            checked={gender === 'Male'}
            onChange={handleGenderChange}
          />
          Male
        </label>
        <br />
        <label>
          <input
            type="radio"
            value="Female"
            checked={gender === 'Female'}
            onChange={handleGenderChange}
          />
          Female
        </label>
      </div>
      <br />
            <p>Selected Gender: {gender}</p>

      <h1>State</h1>
      <select value={state} onChange={handleStateChange}>
        <option value="">Select a state</option>
        <option value="Maharashtra">Maharashtra</option>
        <option value="Karnataka">Karnataka</option>
        <option value="Tamil Nadu">Tamil Nadu</option>
      </select>
      <p>Selected State: {state}</p>
    </div>
  );
};

export default App; 