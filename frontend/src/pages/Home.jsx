import Navbar from "../components/Navbar";
import AppointmentForm from "../components/AppointmentForm";

function Home() {
  return (
    <>
      <Navbar />

      {/* HERO / BACKGROUND SECTION */}
      <div
        style={{
          backgroundImage: "url('/images/hospital-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "calc(100vh - 64px)", 
       }}
      >
        
        {/* Overlay for readability */}
        <div
          style={{
            backgroundColor: "rgba(0,0,0,0.5)",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "40px",
          }}
        >
          <AppointmentForm />
        </div>
      </div>
    </>
  );
}

export default Home;
