
function BackgroundBalloons() {
    return (
      <div className="circles-background">
        {Array.from({ length: 10 }, (_, index) => (
          <div
            key={index}
            className={`circle circle-${index + 1}`}
          />
        ))}
      </div>
    );
  }
  
  export default BackgroundBalloons;
  