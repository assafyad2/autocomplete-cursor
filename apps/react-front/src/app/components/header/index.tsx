import styles from './header.module.scss';

export const Header = () => {
  return (
    <div className={styles.header}>
      <img
        src={'https://assets.yad2.co.il/common/logo-default.svg'}
        width={71}
        alt="yad2"
      />
      Autocomplete
    </div>
  );
};
