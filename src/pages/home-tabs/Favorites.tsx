import { IonButton, IonButtons, IonContent, IonHeader, IonMenuButton, IonPage, IonTabButton, IonTitle, IonToolbar } from "@ionic/react";

const Favorites: React.FC = () => { 
    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonTabButton>

                    </IonTabButton>
                    <IonButtons>
                            <IonMenuButton></IonMenuButton>
                            <IonTitle>Favorites</IonTitle>
                    </IonButtons>
                    
                </IonToolbar>
            </IonHeader>
            <IonContent fullscreen> </IonContent>
        </IonPage>
    );

}

export default Favorites;