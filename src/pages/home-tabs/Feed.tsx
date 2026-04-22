import { IonButton, IonButtons, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCol, IonContent, IonGrid, IonHeader, IonIcon, IonImg, IonItem, IonLabel, IonList, IonListHeader, IonMenuButton, IonPage, IonRow, IonTitle, IonToolbar } from "@ionic/react";
import { thumbsUpOutline, chatboxEllipsesOutline, shareOutline, downloadOutline } from "ionicons/icons";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

const Feed: React.FC = () => {
  const location = useLocation();
  const [selectedGame, setSelectedGame] = useState<string | null>(null);

  const labels = [
    { name: 'Pokémon Yellow' },
    { name: 'Mega Man X' },
    { name: 'The Legend of Zelda' },
    { name: 'Pac-Man' },
    { name: 'Super Mario World' },
  ];

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const game = params.get('game');
    const decodedGame = game ? decodeURIComponent(game) : null;
    setSelectedGame(decodedGame);
  }, [location.search]);

  const displayedLabels = selectedGame
    ? labels.filter(label =>
        label.name.toLowerCase() === selectedGame.toLowerCase()
      )
    : labels;

  const GameName = displayedLabels.length > 0 ? displayedLabels[0].name : null;
 
  return (
    <IonPage key={location.search}>

      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Feeds {GameName && `- ${GameName}`}</IonTitle>
          
        </IonToolbar>
      </IonHeader>


      <IonContent className="ion-padding">
                    <IonList inset={true}>
                        {displayedLabels.map((item, index) => (
                            <IonItem key={index}>
                              <IonCard style={{ width: '100%' }}>
                                <img
                                  alt="Silhouette of mountains" src="https://ionicframework.com/docs/img/demos/card-media.png"/>
                                <IonCardHeader>
                                  <IonCardTitle>{item.name}</IonCardTitle>
                                </IonCardHeader>

                                <IonGrid>
                                  <IonRow>
                                    <IonCol>
                                      <IonButton>
                                        <IonIcon icon={thumbsUpOutline} />
                                        <IonLabel>Like</IonLabel>
                                      </IonButton>
                                    </IonCol>
                                    <IonCol>
                                      <IonButton>
                                        <IonIcon icon={chatboxEllipsesOutline} />
                                        <IonLabel>Comment</IonLabel>
                                      </IonButton>
                                    </IonCol>
                                    <IonCol>
                                      <IonButton>
                                        <IonIcon icon={shareOutline} />
                                        <IonLabel>Share</IonLabel>
                                      </IonButton>
                                    </IonCol>
                                  </IonRow>
                                </IonGrid>
                              </IonCard>
                            </IonItem>
                          ))}

                
                    </IonList>
            </IonContent>

    </IonPage>
  );
};

export default Feed;