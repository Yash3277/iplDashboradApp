// Write your code here
import './index.css'

const LatestMatch = props => {
  const {matchDetails} = props
  const {
    umpires,
    result,
    manOfTheMatch,
    date,
    venue,
    competingTeam,
    competingTeamLogo,
    firstInnings,
    secondInnings,
  } = matchDetails
  return (
    <div className="team-match-card">
      <div className="first-container">
        <div className="container-1">
          <p className="card-heading">{competingTeam}</p>
          <p className="card-date">{date}</p>
          <p className="card-para">{venue}</p>
          <p className="card-para">{result}</p>
        </div>
        <div className="container-2">
          <img
            src={`${competingTeamLogo}`}
            alt={`latest match ${competingTeam}`}
            className="team-logo"
          />
        </div>
      </div>
      <hr className="line-breaker" />
      <div className="container-3">
        <h2 className="container-3-headings">First Innings</h2>
        <p className="container-3-para">{firstInnings}</p>
        <h2 className="container-3-headings">Second Innings</h2>
        <p className="container-3-para">{secondInnings}</p>
        <h2 className="container-3-headings">Man Of The Match</h2>
        <p className="container-3-para">{manOfTheMatch}</p>
        <h2 className="container-3-headings">Umpires</h2>
        <p className="container-3-para">{umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
