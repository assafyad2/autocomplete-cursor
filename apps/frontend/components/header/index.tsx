import * as styles from './header.module.scss';
import NextImage from 'next/image';

export const Header = () => {
    return (
        <h1>
            <NextImage src={'https://assets.yad2.co.il/common/logo-default.svg'} height={35} width={71} alt="yad2" />
            Autocomplete
        </h1>
    )
}