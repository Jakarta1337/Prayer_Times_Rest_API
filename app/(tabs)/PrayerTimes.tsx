import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface PrayerTimeProps {
  title: string;
  time: string;
}

const PrayerTime: React.FC<PrayerTimeProps> = ({ title, time }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.time}>{time}</Text>
    </View>
  );
};

const index = () => {
  const prayerTimes = [
    { title: "Sobh (Fajr)", time: "04:09" },
    { title: "Chorouq", time: "06:02" },
    { title: "Dohr", time: "13:47" },
    { title: "Asr", time: "17:56" },
    { title: "Maghrib", time: "21:30" },
    { title: "Ishaa", time: "22:50" },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.nextPrayerTitle}>Next Prayer Maghrib</Text>
      <Text style={styles.nextPrayerTime}>02:46:59</Text>
      <View style={styles.prayerTimesContainer}>
        {prayerTimes.map((prayer, index) => (
          <PrayerTime key={index} title={prayer.title} time={prayer.time} />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  nextPrayerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  nextPrayerTime: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  prayerTimesContainer: {
    width: "100%",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
  },
  time: {
    fontSize: 16,
  },
});

export default index;
