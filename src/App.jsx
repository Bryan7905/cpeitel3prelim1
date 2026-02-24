import './App.css';

function Header(props) {
  return <div className="header">{props.name}</div>;
}

function Box({number}) {
  return <div className={`box item-${number}`}>{number}</div>;
}
function App() {
  return (
    <div className="container">
      <Header name="Bryan Oliver Galang" />
      <main className="grid-container">
        <Box number={1} />
        <Box number={2} />
        <Box number={3} />
        <Box number={4} />
        <Box number={5} />
        <Box number={6} />
        <Box number={7} />
        <Box number={8} />
      </main>
    </div>
  );
}

export default App;