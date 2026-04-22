import {
  IonButtons, IonContent, IonHeader, IonItem, IonList, IonMenuButton, IonPage, IonSearchbar, IonTitle, IonToolbar
} from "@ionic/react";
import { useState } from "react";

const Search: React.FC = () => {

  const data = [
    'Pokémon Yellow',
    'Mega Man X',
    'The Legend of Zelda',
    'Pac-Man',
    'Super Mario World'
  ];

  const [results, setResults] = useState<string[]>([...data]);

  const handleInput = (event: CustomEvent) => {
    const query = (event.detail.value || '').toLowerCase();

    setResults(
      data.filter((d) => d.toLowerCase().includes(query))
    );
  };

  return (
    <IonPage>

      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Search</IonTitle>   
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>

        <IonSearchbar debounce={1000}  onIonInput={handleInput} />

        <IonList>
          {results.map((result, index) => (
            <IonItem key={index}>
              {result}
            </IonItem>
          ))}
        </IonList>

      </IonContent>

    </IonPage>
  );
};

export default Search;