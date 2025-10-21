import DiariesNew from '@/components/diaries-new';

export default function TempPage() {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      padding: '20px',
      backgroundColor: '#f5f5f5'
    }}>
      <DiariesNew />
    </div>
  );
}
