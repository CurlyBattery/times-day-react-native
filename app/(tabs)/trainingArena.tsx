import React, {useEffect} from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';
import * as Notifications from "expo-notifications";


export default function TrainingArenaPage() {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldPlaySound: true,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });

  useEffect(() => {
    Notifications.scheduleNotificationAsync({
      content: {
        title: "⚔️ Тренировка на арене",
        body: "Сегодняшняя тренировка завершена! Вы стали сильнее 💪"
      },
      trigger: null
    });
  }, []);

  return (
      <View style={styles.container}>
        <Text style={styles.text}>Training on arena</Text>
        <Image
            source={require('@/assets/images/training.png')}
            style={styles.image}
            resizeMode="contain"
        />
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#000',
  },
  image: {
    width: 300,
    height: 300,
  },
});
