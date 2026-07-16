
document.addEventListener('DOMContentLoaded', () => {
    const marksInputs = document.querySelectorAll('.marks-input');
    const totalMarksSpan = document.getElementById('total-marks');
    const percentageSpan = document.getElementById('percentage');
    const overallGradeSpan = document.getElementById('overall-grade');
    const passFailSpan = document.getElementById('pass-fail');

    const totalSubjects = 8;
    const maxMarksPerSubject = 100;


    const calculateGrade = (marks) => {
        if (marks >= 90) return 'A+';
        if (marks >= 80) return 'A';
        if (marks >= 75) return 'B+';
        if (marks >= 70) return 'B';
        if (marks >= 65) return 'C+';
        if (marks >= 60) return 'C';
        if (marks >= 50) return 'D';
        return 'F';
    };

    const getGradeClass = (grade) => {
        return `grade-${grade.replace('+', 'plus')}`;
    };

    const updateResult = () => {
        let totalMarks = 0;
        let allMarksValid = true;

        marksInputs.forEach(input => {
            const marks = parseFloat(input.value);
            const subject = input.dataset.subject;
            const gradeOutput = document.getElementById(`grade-${subject}`);

        
            gradeOutput.className = 'grade-output';

            if (isNaN(marks) || marks < 0 || marks > 100) {
                allMarksValid = false;
                gradeOutput.textContent = 'Invalid';
            } else {
                totalMarks += marks;
                const grade = calculateGrade(marks);
                gradeOutput.textContent = grade;
                gradeOutput.classList.add(getGradeClass(grade));
            }
        });

        if (allMarksValid) {
            const percentage = (totalMarks / (totalSubjects * maxMarksPerSubject)) * 100;
            const overallGrade = calculateGrade(percentage);
            const passStatus = percentage >= 50 ? 'Pass' : 'Fail';

            totalMarksSpan.textContent = totalMarks;
            percentageSpan.textContent = percentage.toFixed(2) + '%';
            overallGradeSpan.textContent = overallGrade;
            passFailSpan.textContent = passStatus;

    
            overallGradeSpan.className = getGradeClass(overallGrade);
            passFailSpan.className = passStatus.toLowerCase();
        } else {
           
            totalMarksSpan.textContent = '0';
            percentageSpan.textContent = '0.00%';
            overallGradeSpan.textContent = 'N/A';
            passFailSpan.textContent = 'N/A';
            overallGradeSpan.className = '';
            passFailSpan.className = '';
        }
    };


    marksInputs.forEach(input => {
        input.addEventListener('input', updateResult);
    });

    updateResult();
});