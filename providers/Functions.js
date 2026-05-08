import PushNotification, { Importance } from 'react-native-push-notification';

const localPushNotification = async (notification) => {
    console.log(notification.android.imageUrl);
    try {
        // Display local notification
        PushNotification.localNotification({
            channelId: 'AssamJobz',
            messageId: notification.messageId,
            title: notification.title,
            message: notification.body,
            bigPictureUrl: notification?.android?.imageUrl,
            vibrate: false,
        });
    } catch (error) {
        console.log('Error handling push notification:', error);
    }
};

export { localPushNotification };
