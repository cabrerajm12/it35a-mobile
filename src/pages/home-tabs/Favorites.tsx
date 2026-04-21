import { IonButtons, IonContent, IonHeader, IonImg, IonItem, IonLabel, IonList, IonListHeader, IonMenuButton, IonPage, IonTitle, IonToolbar } from "@ionic/react";
const Feed: React.FC = () => {

  const labels = [
    { name: 'Pokémon Yellow' },
    { name: 'Mega Man X' },
    { name: 'The Legend of Zelda' },
    { name: 'Pac-Man' },
    { name: 'Super Mario World' },
  ];
  return (
    <IonPage>

      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Feeds</IonTitle>
        </IonToolbar>
      </IonHeader>


      <IonContent className="ion-padding">

        <IonList>
          {labels.map((item, index) => (
            <IonItem key={index}>
              <IonLabel>{item.name}</IonLabel>
            </IonItem>
          ))}
        </IonList>
       
      </IonContent>

    </IonPage>
  );
};

export default Feed;