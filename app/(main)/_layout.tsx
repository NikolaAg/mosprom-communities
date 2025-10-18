import { Stack } from 'expo-router';

export default function MainLayout() {
  return (
    <Stack>
      <Stack.Screen 
        name="index" 
        options={{ 
          title: 'Моспром.Сообщества',
          headerShown: false // Скрываем header для главного экрана
        }} 
      />
      <Stack.Screen 
        name="profile" 
        options={{ 
          title: 'Мой профиль',
          headerBackTitle: 'Назад', // Текст кнопки "Назад" на iOS
          headerTintColor: '#2e86de', // Цвет кнопок header
          headerTitleStyle: {
            fontWeight: 'bold',
          }
        }} 
      />
      <Stack.Screen 
        name="cases" 
        options={{ 
          title: 'Кейсы и проекты',
          headerBackTitle: 'Назад',
          headerTintColor: '#2e86de',
          headerTitleStyle: {
            fontWeight: 'bold',
          }
        }} 
      />
      <Stack.Screen 
        name="notifications" 
        options={{ 
          title: 'Уведомления',
          headerBackTitle: 'Назад',
          headerTintColor: '#2e86de',
          headerTitleStyle: {
            fontWeight: 'bold',
          }
        }} 
      />
      <Stack.Screen 
        name="create-community" 
        options={{ 
          title: 'Создать сообщество',
          headerBackTitle: 'Назад',
          headerTintColor: '#2e86de',
          headerTitleStyle: {
            fontWeight: 'bold',
          }
        }} 
      />
      <Stack.Screen 
        name="create-case" 
        options={{ 
          title: 'Создать кейс',
          headerBackTitle: 'Назад', 
          headerTintColor: '#2e86de',
          headerTitleStyle: {
            fontWeight: 'bold',
          }
        }} 
      />
      <Stack.Screen 
        name="leaderboard" 
        options={{ 
          title: 'Рейтинг участников',
          headerBackTitle: 'Назад',
          headerTintColor: '#2e86de',
          headerTitleStyle: {
            fontWeight: 'bold',
          }
        }} 
      />
      <Stack.Screen 
        name="events" 
        options={{ 
          title: 'Мероприятия',
          headerBackTitle: 'Назад',
          headerTintColor: '#2e86de',
          headerTitleStyle: {
            fontWeight: 'bold',
          }
        }} 
      />
    </Stack>
  );
}