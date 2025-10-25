import VehicleDetailsPage from "./VehicleDetailsPage";

const App = () => {
  return (
    <div>
      <VehicleDetailsPage
        make={"Toyota"}
        model={"kwr45787hsn"}
        year={2025}
        start={() => console.log("Car engine started")}
      />
    </div>
  );
};

export default App;
