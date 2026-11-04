export default function SideBar(props) {
    const { handleToggleModal, data } = props
    const item = Array.isArray(data) ? data[0] : data

    // Clean up the explanation: strip leading "Explanation:" label and trailing "Tomorrow's picture:" blurb
    function cleanExplanation(raw) {
        if (!raw) return ""
        let text = raw
        // Remove leading <strong>Explanation:</strong> or "Explanation:" prefix
        text = text.replace(/^(\s*<strong>Explanation:<\/strong>\s*)/i, "")
        text = text.replace(/^(\s*Explanation:\s*)/i, "")
        // Remove trailing "Tomorrow's picture:" and everything after it
        text = text.replace(/<br\s*\/?>\s*<br\s*\/?>\s*<strong>Tomorrow'?s picture:<\/strong>.*/is, "")
        text = text.replace(/\n?\s*Tomorrow'?s picture:.*/is, "")
        return text.trim()
    }

    const isHtml = item?.explanation && /<[a-z][\s\S]*>/i.test(item.explanation)
    const cleanedExplanation = cleanExplanation(item?.explanation)

    return (
        <div className="sidebar">
            <div onClick={handleToggleModal} className="bgOverlay"></div>
            <div className="sidebarContents">
                <h2>{item?.title}</h2>
                <div className="descriptionContainer">
                    <p className="descriptionTitle">{item?.date}</p>
                    {isHtml ? (
                        <div
                            className="descriptionText"
                            dangerouslySetInnerHTML={{ __html: cleanedExplanation }}
                        />
                    ) : (
                        <p>{cleanedExplanation}</p>
                    )}
                </div>
                <button onClick={handleToggleModal}>
                    <i className="fa-solid fa-arrow-right"></i>
                </button>
            </div>
        </div>
    )
}