
import './App.css';
import Condition from './components/condition';
import Counter from './components/counter';
import Form from './components/form';
import Hello from './components/hello';
import List from './components/list';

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

      <br/><List></List>
      <br/><Form></Form>

      <input type='text' onChange={handleChange}></input>

      <button onClick={handleClick}>Click</button><br/>
      <Counter/>
    </div>
  );
}

export default App;
