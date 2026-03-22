// Write your code here
import './index.css'

const MatchCard = props => {
  const {cardDetails} = props
  const {
    result,
    competingTeam,
    competingTeamLogo,
    matchStatus,
  } = cardDetails
  const resultColor = matchStatus === 'Won' ? 'won' : 'lost'
  return (
    <li className="each-match-item">
      <img
        src={`${competingTeamLogo}`}
        alt={`competing team ${competingTeam}`}
        className="match-card-image"
      />
      <p className="match-team">{competingTeam}</p>
      <p className="match-para">{result}</p>
      <p className={`${resultColor} result`}>{matchStatus}</p>
    </li>
  )
}
export default MatchCard
