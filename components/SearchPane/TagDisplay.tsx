import { useState } from "react";
import TagToggle from "./TagToggle";
import styles from './TagDisplay.module.css';

interface Props {
  tags: string[];
  defaultTagDisplay: boolean;
  setQuery: (arg: string) => void;
  setSearchValue: (arg: string) => void;
}

const TagDisplay: React.FC<Props> = ({
  tags,
  defaultTagDisplay,
  setQuery,
  setSearchValue,
}) => {
  const [showTags, setShowTags] = useState(defaultTagDisplay);

  const setTag = (tag: string) => {
    setQuery(tag);
    setSearchValue(tag);
  };

  const handleTagDisplay = () => {
    if (showTags && tags.length > 0) {
      return (
        <ul className={styles.tagList}>
          {tags.map((tag, index) => (
            <li key={index}>
              <button
                className={styles.tagItem}
                onClick={() => setTag(tag)}
                type="button"
              >
                {tag}
              </button>
            </li>
          ))}
        </ul>
      );
    }
  };

  // There's no need to display this stuff if there are no tags at all.
  if (tags.length === 0) {
    return null;
  }

  return (
    <div>
      <div
        className={styles.mobileHeaderContainer}
        onClick={() => setShowTags(!showTags)}
      >
        <h3 className={styles.header}>
          Popular tags in this category
        </h3>
        <TagToggle display={showTags} />
      </div>
      <div className={styles.desktopHeaderContainer}>
        <h3 className={styles.header}>
          Popular tags in this category
        </h3>
      </div>
      {handleTagDisplay()}
    </div>
  );
};

export default TagDisplay;
