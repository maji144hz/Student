import ResponsiveCard from "./ResponsiveCard";


function App() {
  return (
    <div className="p-6">
      <ResponsiveCard
        image="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500"
        category="Technology"
        title="เริ่มต้นเขียน React"
        description="เรียนรู้พื้นฐานการสร้าง Responsive UI ด้วย Tailwind CSS"
        date="14 ธ.ค. 2026"
      />
    </div>
  );
}


export default App;