const items = 
[
  "Apples", "Bananas", "Cherries", "Pineapples"
];

function Header() 
{
  return <h1>My Grocery List</h1>;
}

function Question1() 
{
  return <h2>When the list component is rendered twice you get two list</h2>;
}

function Question2() 
{
  return <h2>When a new item is added to the array it shows in both list</h2>;
}



function List({ items }) 
{
  const listItems = items.map((item) => <li key={item}>{item}</li>);
  return <ul>{listItems}</ul>;
}

function App() 
{
  return (
    <div>
      <Header />


      <Question1 />
      <Question2 />
      <List items={items} />
      <List items={items} />

      
    </div>
  );
}





export default App;