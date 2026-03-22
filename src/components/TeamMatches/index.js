// Write your code here
import './index.css'
import {Component} from 'react'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'

import Loader from 'react-loader-spinner'

import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

class TeamMatches extends Component {
  state = {
    teamBanner: '',
    teamLatestMatches: {},
    teamRecentMatches: [],
    isLoading: true,
    id: '',
  }
  componentDidMount() {
    this.getSpecificTeam()
  }
  getSpecificTeam = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()
    const updatedData = {
      teamBannerUrl: data.team_banner_url,
      latestMatchDetails: data.latest_match_details,
      recentMatches: data.recent_matches,
    }
    // console.log(updatedData)
    const lmd = updatedData.latestMatchDetails
    const rm = updatedData.recentMatches
    const updatedLatestMatches = {
      umpires: lmd.umpires,
      result: lmd.result,
      manOfTheMatch: lmd.man_of_the_match,
      id: lmd.id,
      date: lmd.date,
      venue: lmd.venue,
      competingTeam: lmd.competing_team,
      competingTeamLogo: lmd.competing_team_logo,
      firstInnings: lmd.first_innings,
      secondInnings: lmd.second_innings,
      matchStatus: lmd.match_status,
    }
    const updatedRecentMatches = rm.map(item => ({
      umpires: item.umpires,
      result: item.result,
      manOfTheMatch: item.man_of_the_match,
      id: item.id,
      date: item.date,
      venue: item.venue,
      competingTeam: item.competing_team,
      competingTeamLogo: item.competing_team_logo,
      firstInnings: item.first_innings,
      secondInnings: item.second_innings,
      matchStatus: item.match_status,
    }))

    this.setState({
      isLoading: false,
      teamBanner: updatedData.teamBannerUrl,
      id: id,
      teamLatestMatches: updatedLatestMatches,
      teamRecentMatches: updatedRecentMatches,
    })
  }
  render() {
    const {isLoading, teamBanner, teamLatestMatches, teamRecentMatches, id} =
      this.state
    //  console.log(isLoading, teamBanner, teamLatestMatches, teamRecentMatches, id)
    const bcClassName = id.toLowerCase()
    return (
      <div className="main-matches-container">
        {isLoading ? (
          <div data-testid="loader">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          <div className={`${bcClassName} team-matches-container`}>
            <img
              src={`${teamBanner}`}
              alt="team banner"
              className="banner-image"
            />
            <p className="label">Latest Matches</p>
            <LatestMatch matchDetails={teamLatestMatches} />
            <ul className="recent-matches-list">
              {teamRecentMatches.map(item => (
                <MatchCard cardDetails={item} key={item.id} />
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }
}

export default TeamMatches
