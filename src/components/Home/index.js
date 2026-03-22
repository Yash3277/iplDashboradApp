// Write your code here
import './index.css'
import Loader from 'react-loader-spinner'

import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

import TeamCard from '../TeamCard'
// import {Link} from 'react-router-dom'
import {Component} from 'react'

class Home extends Component {
  state = {iplTeams: [], isLoading: true}

  componentDidMount() {
    this.getTheIplList()
  }

  getTheIplList = async () => {
    const response = await fetch('https://apis.ccbp.in/ipl')
    const data = await response.json()
    const teamsData = data.teams
    // console.log(teamsData)
    const updatedData = teamsData.map(item => ({
      name: item.name,
      id: item.id,
      teamImageUrl: item.team_image_url,
    }))

    this.setState({isLoading: false, iplTeams: updatedData})
  }

  render() {
    const {isLoading, iplTeams} = this.state
    const iplTeamsContainer = (
      <>
        <div className="logo-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png "
            alt="ipl logo"
            className="logo"
          />
          <h1 className="heading">IPL Dashboard</h1>
        </div>
        <ul className="team-list-container">
          {iplTeams.map(item => (
            <TeamCard teamDetails={item} key={item.id} />
          ))}
        </ul>
      </>
    )
    const loaderContainer = (
      <div data-testid="loader">
        <Loader type="Oval" color="#ffffff" height={50} width={50} />
      </div>
    )
    const homeBodyContainer = isLoading ? loaderContainer : iplTeamsContainer
    return <div className="bg-container">{homeBodyContainer}</div>
  }
}

export default Home
