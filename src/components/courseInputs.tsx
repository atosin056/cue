import { Checkbox } from "expo-checkbox";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View, } from "react-native";

type CourseInputProps = {
    setToNext: React.Dispatch<React.SetStateAction<boolean>>;
};

type CourseInputTwoProps = {
    courseCode: number[];
    setCourseCodes: React.Dispatch<React.SetStateAction<number[]>>;
}

export function CourseInputs({ setToNext }: CourseInputProps) {
    const [isChecked, setIsChecked] = useState(false);

    return (
        <View>
            <Text>Attach Timetable</Text>
            <ExamTimetable />
            <View style={style.checkBox}>
                <Checkbox value={isChecked}
                    onValueChange={setIsChecked}
                    color={isChecked ? '#A8F312' : undefined} />
                <Text style={style.checkBoxText}>Have you started exams?</Text>
            </View>
            {isChecked ? <ExamTimetable /> : null}
            <Pressable style={style.nextButton}
                onPress={() => {
                    setToNext(false);
                }}>
                <Text style={style.nextText}>Next</Text>
            </Pressable>
        </View>
    )
}

export function CourseInputsTwo( { courseCode, setCourseCodes }:  CourseInputTwoProps) {
    const generateCourseCode = () => {
        setCourseCodes(prev => [...prev, prev.length + 1])
    }

    return (
        <>
            {courseCode.map((code) => {
                return (
                    <>
                        <CourseCode key={code}/>
                    </>
                )
            })}
            <View style={{ display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginVertical: 15,
             }}>
                <Pressable style={styles.coursesButton}
                onPress={generateCourseCode}>
                    <Text style={styles.coursesButtonText}>+ Add more courses</Text>
                </Pressable>
            </View>
            <Pressable style={style.nextButton}
                onPress={() => {
                    console.log(courseCode);
                }}>
                <Text style={style.nextText}>Next</Text>
            </Pressable>
        </>
    )
}

function CourseCode() {
    const [isChecked, setIsChecked] = useState<boolean>(false);

    const [unitQty, setUnitQty] = useState<number>(0);

    return (
        <View style={styles.container}>
            <View style={styles.checkBox}>
                <Checkbox value={isChecked}
                    onValueChange={setIsChecked}
                    color={isChecked ? '#A8F312' : undefined} />
                <Text style={styles.code}>MTH101</Text>
            </View>
            <View style={styles.secondContainer}>
                <Pressable style={styles.minusButton} onPress={
                    () => {
                        if (unitQty > 0) {
                            setUnitQty(unitQty - 1);
                        }
                    }
                }>
                    <Text style={styles.buttonText1}>-</Text>
                </Pressable>
                <Text style={styles.qty}>{unitQty}</Text>
                <Pressable style={styles.plusButton} onPress={
                    () => {
                        setUnitQty(unitQty + 1);
                    }
                }>
                    <Text style={styles.buttonText2}>+</Text>
                </Pressable>
            </View>
        </View>
    )
}

function ExamTimetable() {
    return (
        <View style={style.examContainer}>
            <Text style={style.upload}>Attach Timetable</Text>
            <Pressable style={{ backgroundColor: 'grey', padding: 10, borderRadius: 10, marginVertical: 10 }}>
                <Text>timetable.pdf</Text>
            </Pressable>
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
        paddingVertical: 100,
        paddingHorizontal: 20,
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

const styles = StyleSheet.create({
    container: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 10,
        marginBottom: 15,
    },
    code: {
        fontFamily: 'Poppins_400Regular',
        fontSize: 15,
        color: '#fff',
    },
    qty: {
        fontFamily: 'Poppins_400Regular',
        fontSize: 13,
        color: '#fff',
        marginHorizontal: 10,
    },
    minusButton: {
        backgroundColor: '#242424',
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 5,
    },
    plusButton: {
        backgroundColor: '#fff',
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 5,
        
    },
    buttonText1: {
        fontFamily: 'Poppins_400Regular',
        fontSize: 13,
        color: '#fff',
    },
    buttonText2: {
        fontFamily: 'Poppins_400Regular',
        fontSize: 13,
        color: '#000',
    },
    secondContainer: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
    },
    coursesButton: {
        backgroundColor: '#fff',
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderRadius: 100,
        maxWidth: 165,
        marginTop: 10,
    },
    coursesButtonText: {
        fontFamily: 'Poppins_500Medium',
        fontSize: 13,
        color: '#000',
    },
    checkBox: {
        display: 'flex',
        gap: 10,
        flexDirection: 'row',
        alignItems: 'center',
    }
});