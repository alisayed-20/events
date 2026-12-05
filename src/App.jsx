import MainContent from './components/MainContent';
import logo from './assets/images/logo.png';

function App() {
  // JSX code for the App component
  return (
    <>
      <header>
        <div id="logo-img">
          <img src={logo} />
        </div>
        <h1>Learn & Master GitHub Actionss</h1>
      </header>
      <MainContent />
    </>
  );
}

export default App;
