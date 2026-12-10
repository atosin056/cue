import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { CourseInputs, CourseInputsTwo } from "../../components/courseInputs";


export default function UploadDocs() {
    const [toNext, setToNext] = useState(true);
    const [courseCodes, setCourseCodes] = useState([2]);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Upload Documents</Text>
            <Text style={styles.description}>
                Limitless learning, powered by innovation and designed for your country.
            </Text>
            {toNext ?
                <CourseInputs setToNext={setToNext} />
                : 
                <CourseInputsTwo courseCode={courseCodes} setCourseCodes={setCourseCodes} />
            }
        </View>
    )
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
        paddingVertical: 100,
        paddingHorizontal: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 600,
        fontFamily: 'Poppins_600SemiBold',
        color: '#fff',
    },
    description: {
        fontSize: 15,
        color: '#fff',
        marginVertical: 10,
        maxWidth: 330,
        fontFamily: 'Poppins_400Regular',
    },
})

