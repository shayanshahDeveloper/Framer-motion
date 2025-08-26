const Data = () => {
  return (
    <div className="flex space-y-4 gap-2">
      {[...Array(5)].map((_, index) => (
        <div>
          <p key={index} className="bg-yellow-400 text-black px-3 rounded-sm">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolorem,
            velit!
          </p>
        </div>
      ))}
    </div>
  );
};

export default Data;
