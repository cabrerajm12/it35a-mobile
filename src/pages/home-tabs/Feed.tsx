import { IonButton, IonButtons, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCol, IonContent, IonGrid, IonHeader, IonIcon, IonImg, IonItem, IonLabel, IonList, IonListHeader, IonMenuButton, IonPage, IonRow, IonTitle, IonToolbar } from "@ionic/react";
import { thumbsUpOutline, chatboxEllipsesOutline, shareOutline, downloadOutline } from "ionicons/icons";
import { useLocation } from "react-router-dom";
import { useMemo } from "react";

const Feed: React.FC = () => {
  const location = useLocation();

  const labels = [
    { name: 'Pokémon Yellow' },
    { name: 'Mega Man X' },
    { name: 'The Legend of Zelda' },
    { name: 'Pac-Man' },
    { name: 'Super Mario World' },
  ];

  const selectedGame = useMemo(() => {
    const params = new URLSearchParams(location.search);
    return params.get('game');
  }, [location.search]);

  const displayedLabels = selectedGame
    ? labels.filter(label => label.name === selectedGame)
    : labels;
 
  return (
    <IonPage>

      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Feeds {selectedGame && `- ${selectedGame}`}</IonTitle>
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