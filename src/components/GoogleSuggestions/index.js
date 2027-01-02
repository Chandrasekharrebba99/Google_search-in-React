import {Component} from 'react'
import SuggestionItem from '../SuggestionItem'
import {nextActiveIndex, filterSuggestions} from '../../utils/navigation.mjs'

import './index.css'

class GoogleSuggestions extends Component {
  state = {
    searchInput: '',
    activeIndex: -1,
    dismissed: true,
  }

  updateSearchInput = value => {
    this.setState({
      searchInput: value,
      activeIndex: -1,
      dismissed: true,
    })
  }

  onChangeSearchInput = event => {
    this.setState({
      searchInput: event.target.value,
      activeIndex: -1,
      dismissed: false,
    })
  }

  onSearchKeyDown = event => {
    const {searchInput, activeIndex} = this.state
    const {suggestionsList = []} = this.props
    const results = filterSuggestions(suggestionsList, searchInput)
    if (event.key === 'Escape') {
      this.setState({dismissed: true, activeIndex: -1})
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      this.setState({dismissed: false, activeIndex: nextActiveIndex(activeIndex, results.length, event.key)})
    } else if (event.key === 'Enter' && !this.state.dismissed && results[activeIndex]) {
      event.preventDefault()
      this.updateSearchInput(results[activeIndex].suggestion)
    }
  }

  render() {
    const {searchInput, activeIndex, dismissed} = this.state
    const {suggestionsList = []} = this.props

    const searchResults = filterSuggestions(suggestionsList, searchInput)

    return (
      <div className="app-container">
        <div className="google-suggestions-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/google-logo.png"
            alt="google logo"
            className="google-logo"
          />
          <div className="search-input-suggestions-container">
            <div className="search-input-container">
              <img
                alt="search icon"
                className="search-icon"
                src="https://assets.ccbp.in/frontend/react-js/google-search-icon.png"
              />
              <input
                type="search"
                className="search-input"
                placeholder="Search Google"
                aria-label="Search suggestions"
                role="combobox"
                aria-expanded={!dismissed && searchResults.length > 0}
                aria-controls="search-suggestions"
                aria-activedescendant={!dismissed && searchResults[activeIndex] ? 'suggestion-' + activeIndex : undefined}
                onFocus={() => this.setState({dismissed: false})}
                onBlur={() => this.setState({dismissed: true, activeIndex: -1})}
                onKeyDown={this.onSearchKeyDown}
                onChange={this.onChangeSearchInput}
                value={searchInput}
              />
            </div>
            <p role="status">{!dismissed && searchResults.length === 0 ? 'No matching suggestions' : ''}</p>
            <ul id="search-suggestions" role="listbox" className="suggestions-list">
              {!dismissed && searchResults.map((eachSuggestion, index) => (
                <SuggestionItem
                  key={eachSuggestion.id}
                  index={index}
                  active={activeIndex === index}
                  suggestionDetails={eachSuggestion}
                  updateSearchInput={this.updateSearchInput}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }
}

export default GoogleSuggestions
