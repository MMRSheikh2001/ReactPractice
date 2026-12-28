
import './App.css';
import Condition from './components/condition';
import Hello from './components/hello';

function handleChange(event){
  console.log("Value: ",event.target.value);

}

function handleClick() {
  alert("Button Was Clicked");
}
function App() {
  return (
    <div>
      <Hello name="Mahbub"></Hello>
      <Hello name="Sabbir"></Hello>
      <Condition hasMessage={true}></Condition>

      <input type='text' onChange={handleChange}></input>

      <button onClick={handleClick}>Click</button>
    </div>
  );
}

export default App;
