import styles from '../styles/searchBox.module.scss';

interface SearchBoxProps {
    onTextBoxChange: (value: string) => void
}

const SearchBox = (props: SearchBoxProps) => {
    return (
        <div className={styles.searchBox}>
            <input 
                onChange={e => props.onTextBoxChange(e.target.value)} 
                type="text" 
                placeholder="Search" 
            />
        </div>
    )
}

export default SearchBox;
