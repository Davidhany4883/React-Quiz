function StartScreen({ numOfQuestions, dispatch }) {
  return (
    <div className="start">
      <h2> Welcome To The React Quiz!</h2>
      <h3> {numOfQuestions} questions to test your React skilles</h3>
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "start" })}
      >
        Let's start
      </button>
    </div>
  );
}

export default StartScreen;
