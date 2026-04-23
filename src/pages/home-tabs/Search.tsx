import {IonButtons, IonContent, IonHeader, IonItem, IonList, IonMenuButton, IonPage, IonSearchbar, IonTitle, IonToolbar } from "@ionic/react";
import { useState } from "react";
import { useHistory } from "react-router-dom";

const Search: React.FC = () => {
  const history = useHistory();

  const data = [
    'Pokémon Yellow',
    'Mega Man X',
    'The Legend of Zelda',
    'Pac-Man',
    'Super Mario World'
  ];

  const [results, setResults] = useState<string[]>([]);

  const handleInput = (event: CustomEvent) => {
    const query = (event.detail.value || '').toLowerCase();
    if (query.trim() === '') {
      setResults([]);
      return;
    }
    setResults(
      data.filter((d) => d.toLowerCase().includes(query))
      
    );
  };
  const handleGameClick = (gameName: string) => {
    const activeElement = document.activeElement as HTMLElement;
    if (activeElement) {
      activeElement.blur();
    }
    
    history.push(`/feed?game=${encodeURIComponent(gameName)}`);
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
        <IonSearchbar debounce={0} onIonInput={handleInput} />
        <IonList>
          {results.map((result, index) => (
            <IonItem 
              key={result}
              button
              onClick={() => handleGameClick(result)}
            >
              {result}
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Search;