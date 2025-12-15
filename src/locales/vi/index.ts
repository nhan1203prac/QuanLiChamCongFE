import common from './common';
import auth from './auth';
import validation from './validation';
import layout from './layout';
import dashboard from './dashboard';
import qlcc from './qlcc';
import qltk from './qltk';
import qlbv from './qlbv';
import employeeLocale from './employee';
import departmentLocale from './department';
import roleLocale from './role';
import accessHistoryLocale from './accessHistory';
import settingLocale from './setting';

export default {
    common,
    auth,
    validation,
    ...layout,
    dashboard,
    qlcc,
    qltk,
    qlbv,
    employee: employeeLocale,
    department: departmentLocale,
    role: roleLocale,
    accessHistory: accessHistoryLocale,
    setting: settingLocale
};
