// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { useEffect, useState } from "react";
import styles from "./page.module.scss";
import { Header, PageContent } from "../";
import { Route, Routes, Link, useNavigate } from "react-router-dom";
import axios from "axios";

type Items = { [key: string]: null | string[] };

export const AutoCompletePage = () => {
  const [text, setText] = useState("");
  const [items, setItems] = useState<Items>({});
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const resu = async () => {
      try {
        const reslt = await axios.get(
          `http://localhost:3333/api/getAutoComplete?field=${text}`
        );
        setItems(reslt.data.data);
      } catch (err) {
        navigate("/error");
      }
    };

    resu();
  }, [text]);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <img
          src={"https://assets.yad2.co.il/common/logo-default.svg"}
          width={71}
          alt="yad2"
        />
        Autocomplete
      </div>
      <input
        className={styles.autocomplete}
        type="text"
        placeholder="Search..."
        value={text}
        onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
          const inputValue = event.target.value.toString();
          setText(inputValue);
        }}
      />
      <div className={styles.list}>
        {Object.keys(items)
          .map((cityName) => ({
            title: cityName,
            subItems: items[cityName]
              ? items[cityName]?.map((neigh) => ({ title: neigh }))
              : [],
          }))
          .map((item, index) => {
            return (
              <div key={index}>
                {(item.subItems?.length && (
                  <details open={open}>
                    <summary onClick={() => setOpen(!open)}>
                      {item.title}
                    </summary>
                    <div>
                      {item.subItems.map((_item, index) => (
                        <div key={index}>{_item.title}</div>
                      ))}
                    </div>
                  </details>
                )) || <div>{item.title}</div>}
              </div>
            );
          })}
      </div>
      <Link to="/">go to homepage</Link>
    </div>
  );
};
