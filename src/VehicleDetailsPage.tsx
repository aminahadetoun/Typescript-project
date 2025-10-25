interface IVehicle {
  make: string;
  model: string;
  year: number;
  start: () => void;
}

const VehicleDetailsPage = ({ make, model, year, start }: IVehicle) => {
  return (
    <div>
      <h2>make: {make}</h2>
      <h3>model: {model}</h3>
      <h4>year: {year}</h4>
      <button onClick={start}>Start vehicle</button>
    </div>
  );
};

export default VehicleDetailsPage;
