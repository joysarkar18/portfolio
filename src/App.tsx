import Nav from './components/Nav';
import Outro from './components/Outro';
import Story from './story/Story';
import { useLenis } from './hooks/useLenis';

export default function App() {
  useLenis();
  return (
    <div className="min-h-screen bg-base text-fg">
      <Nav />
      <main>
        <Story />
      </main>
      <Outro />
    </div>
  );
}
