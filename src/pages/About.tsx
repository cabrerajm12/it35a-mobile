import { IonButtons, IonContent, IonHeader, IonMenuButton, IonPage, IonTitle, IonToolbar } from "@ionic/react";

const about: React.FC = () => {
    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonButtons>
                        <IonMenuButton></IonMenuButton>
                        <IonTitle>About</IonTitle>
                    </IonButtons>
                    
                </IonToolbar>
            </IonHeader>
            <IonContent fullscreen>
                <p>This is the About page.</p>
            </IonContent>
        </IonPage>
    );
};

export default about;