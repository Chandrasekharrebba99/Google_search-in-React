import './index.css'

const SuggestionItem = props => {
  const {suggestionDetails, updateSearchInput, index, active} = props
  const {suggestion} = suggestionDetails

  const onClickSuggestion = () => {
    updateSearchInput(suggestion)
  }

  return (
    <li id={'suggestion-' + index} role="option" aria-selected={active} className="suggestion-item" style={active ? {backgroundColor: '#e8f0fe'} : undefined}>
      <button type="button" className="suggestion-text" onClick={onClickSuggestion}>{suggestion}</button>
      <button
        type="button"
        className="arrow-button"
        aria-label={'Use suggestion: ' + suggestion}
        onClick={onClickSuggestion}
      >
        <img
          src="https://assets.ccbp.in/frontend/react-js/diagonal-arrow-left-up.png"
          alt=""
          className="arrow"
        />
      </button>
    </li>
  )
}

export default SuggestionItem
