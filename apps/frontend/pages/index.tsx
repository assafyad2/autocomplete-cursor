import { Header } from '../components/header';
import { List } from '../components/list';

export function Index() {
  return (
    <>
      <Header />
      {/** autocomplete */}
      <List items={[
        { title: 'test1' },
        { title: 'test2' },
        { title: 'test3', subItems: [
          { title: 'subTest1' },
          { title: 'subTest2' },
          { title: 'subTest3' },
          { title: 'subTest4' }
        ] },
        { title: 'test4' },
      ]} />
    </>
  );
}

export default Index;
