function Progress({ index, numOfQuestions, points, maxNumOfPoints, answer }) {
  return (
    <header className="progress">
      {/* Number(answer !== null 3shan al progress yt3ml awel ma y select option  */}
      <progress max={numOfQuestions} value={index + Number(answer !== null)} />
      <p>
        Questions <strong>{index + 1}</strong>/{numOfQuestions}
      </p>
      <p>
        <strong>{points}</strong>/{maxNumOfPoints}
      </p>
    </header>
  );
}

export default Progress;
