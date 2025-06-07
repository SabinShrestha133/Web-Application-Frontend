export default function Homepage() {

const Homepage = () => {
  const vehicles = [
    { name: 'Bike', icon: '🏍️' },
    { name: 'Car', icon: '🚗' },
    { name: 'Others', icon: '🛺' },
  ];

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center">
      <div className="flex flex-row gap-8 flex-wrap justify-center">
        {vehicles.map((vehicle) => (
          <div
            key={vehicle.name}
            className="group w-82 h-82 bg-base-100 shadow-md rounded-lg flex flex-col items-center justify-center cursor-pointer transition-all duration-300 border border-transparent hover:border-primary hover:shadow-[0_0_25px_#1e40af55]"
          >
            <div className="text-5xl transition-colors duration-300 group-hover:text-primary">
              {vehicle.icon}
            </div>
            <h3 className="mt-4 text-xl font-semibold transition-colors duration-300 group-hover:text-primary">
              {vehicle.name}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};
    return (
        <div>
        <Homepage />
        </div>
    );
}
