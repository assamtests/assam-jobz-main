import moment from 'moment';

export function FormatDate({ required, date }) {
    var format = required === 'time' ? 'dddd | hh:mm A' : 'D, MMMM YYYY';
    var formattedDate = moment(date).format(format);
    return formattedDate;
}

export function TimeAgo({ date }) {
    const currentDate = moment();
    const targetDate = moment(date);
    return targetDate.from(currentDate);
}

export function convertMillisecondsToMinutes(milliseconds) {
    const minutes = milliseconds / (1000 * 60);
    return minutes;
}

export function ExpireCheck({ date }) {
    const currentDate = moment();
    const targetDate = moment(date);

    if (targetDate.isBefore(currentDate)) {
        // Date is expired
        const monthsAgo = currentDate.diff(targetDate, 'months');
        if (monthsAgo > 0) {
            return `Expired ${monthsAgo} ${monthsAgo === 1 ? 'month' : 'months'} ago`;
        } else {
            const daysAgo = currentDate.diff(targetDate, 'days');
            return `Expired ${daysAgo} ${daysAgo === 1 ? 'day' : 'days'} ago`;
        }
    } else {
        // Date is in the future
        const monthsToExpire = targetDate.diff(currentDate, 'months');
        if (monthsToExpire > 0) {
            return `Expires in ${monthsToExpire} ${monthsToExpire === 1 ? 'month' : 'months'}`;
        } else {
            const daysToExpire = targetDate.diff(currentDate, 'days');
            return `Expires in ${daysToExpire} ${daysToExpire === 1 ? 'day' : 'days'}`;
        }
    }
}
