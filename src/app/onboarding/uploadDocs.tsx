import { Checkbox } from "expo-checkbox";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";


export default function UploadDocs() {
    const [isChecked, setIsChecked] = useState(false);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Upload Documents</Text>
            <Text style={styles.description}>
                Limitless learning, powered by innovation and designed for your country.
            </Text>
            <Text>Attach Timetable</Text>
            <ExamTimetable />
            <View style={styles.checkBox}>
                <Checkbox value={isChecked}
                onValueChange={setIsChecked}
                color={isChecked ? '#A8F312' : undefined}/>
                <Text style={styles.checkBoxText}>Have you started exams?</Text>
            </View>
            {isChecked ? <ExamTimetable /> : null}
            <Pressable style={styles.nextButton}>
                <Text style={styles.nextText}>Next</Text>
            </Pressable>
        </View>
    )
};

function ExamTimetable() {
    return (
        <View style={styles.examContainer}>
            <Text style={styles.upload}>Attach Timetable</Text>
            <Pressable style={{backgroundColor: 'grey', padding: 10, borderRadius: 10, marginVertical: 10}}>
                <Text>timetable.pdf</Text>
            </Pressable>
        </View>
    )
}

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
    upload: {
        fontSize: 15,
        color: '#fff',
    },
    examContainer: {
        marginVertical: 5,
    },
    checkBox: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        marginTop: 5,
    },
    checkBoxText: {
        color: '#fff',
        fontSize: 15,
        fontFamily: 'Poppins_400Regular',
        marginLeft: 10,
        flex: 1,
    },
    nextButton: {
        backgroundColor: '#A8F312',
        paddingVertical: 15,
        borderRadius: 100,

    },
    nextText: {
        color: '#000',
        fontSize: 12,
        fontFamily: 'Poppins_600SemiBold',
        textAlign: 'center',
    }
})