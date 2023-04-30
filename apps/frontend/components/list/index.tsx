import * as styles from './list.module.scss';

type props = {
    items: {
        title: string,
        subItems?: {
            title: string
        }[]
    }[]
}

export const List = ({ items }: props) => {
    return (
        <ul className={styles.list}>
            {items.map(item => <li key={item.title}>{item.title}</li>)}
        </ul>
    )
};