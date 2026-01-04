import { PracticeSummaryCard } from './components/practiceSummaryCard';
import { mockPractices } from './fakedata/mockPractice';


function App() {
  return (
    <main className='min-h-screen bg-gray-50 p-6'>
      <div className='max-w-6xl mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
        {mockPractices.map((practice) => (
          <PracticeSummaryCard key={practice.id} practice={practice} />
        ))}
      </div>
    </main>
  );
}

export default App;
