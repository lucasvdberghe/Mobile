import { StyleSheet, Text, View, ViewProps, Image } from "react-native";
import React from "react";

interface ContentProps extends ViewProps {
  student: Student;
}

const Content = ({ student, ...props }: ContentProps) => {
  return (
    <View {...props} style={[props.style, styles.container]}>
      <View style={styles.personInfo}>
        <Image
          style={styles.image}
          source={{
            uri: "https://picsum.photos/200",
          }}
        />
        <Text style={styles.studentName}>{student.name}</Text>
      </View>
      <Text style={styles.h1}>Vakken:</Text>
      {student.courses.map((c) => (
        <View key={c.id} style={styles.course}>
          <Text style={{ fontWeight: "bold" }}>{c.name}</Text>
          <Text>{c.description}</Text>
        </View>
      ))}
    </View>
  );
};

export default Content;

const styles = StyleSheet.create({
  container: {
    padding: 15,
  },
  personInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  image: {
    width: 100,
    height: 100,
  },
  studentName: {
    fontWeight: "bold",
    fontSize: 18,
  },
  h1: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 10,
  },
  course: {
    marginLeft: 15,
    marginBottom: 35,
  },
});
