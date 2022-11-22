import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './depatment.styles';
import { useHistory } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Grid } from '@material-ui/core';
import Multiselect from 'multiselect-react-dropdown';
import Pagination from '@material-ui/lab/Pagination';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';
import TranslationMessage from 'configs/translations/TranslationMessage';

//ROUTES
import { ADD_DEPARTMENT } from '../../routes/routes';

const Department = props => {
  const intl = useIntl();
  const history = useHistory();
  const dispatch = useDispatch();
  const getDeptList = useSelector(state => state.auth.getDeptList);
  console.log(getDeptList, 'getDeptList');
  const [page, setPage] = useState(1);

  const changePage = (_selected, value) => {
    setPage(value);
  };

  console.log(props?.location, 'propss');
  const editData = props?.location?.state;
  console.log('editData :', editData);

  const dropdowns = ['HCL ', 'samsung'];
  const [selectCategory, setSelectCategory] = useState(editData ? [editData?.difficultyLevel] : 'Select');

  useEffect(() => {
    dispatch(AuthActions.listDepartmentRequest());
  }, []);

  const names = ['Department Name', 'Company Id', 'Department Code', 'Actions'];

  return (
    <Layout heading={intl.formatMessage({ id: 'department' })}>
      <S.buttonContainer>
        <input
          type="text"
          value=""
          name="keyword"
          placeholder="Search"
          style={{ marginTop: '48px', padding: '6px', border: '1px solid black', borderRadius: '6px', width: '20%' }}
          onChange={() => {}}
        />
        <Grid item xs={4}>
          <S.Title>
            <TranslationMessage id="drop_companyId" />
          </S.Title>
          <Multiselect singleSelect isObject={false} options={dropdowns} onSelect={setSelectCategory} selectedValues={[selectCategory]} />
        </Grid>
        <S.button onClick={() => history.push(ADD_DEPARTMENT)}>Add Department</S.button>
      </S.buttonContainer>

      <S.table className="table">
        <thead className="table-th">
          <S.tr>
            {names.map(x => (
              <S.th>{x}</S.th>
            ))}
          </S.tr>
        </thead>

        <tbody className="table-body"></tbody>
      </S.table>
      <S.Pagination>
        <Pagination onChange={changePage} page={page} variant="outlined" shape="rounded" />
      </S.Pagination>
    </Layout>
  );
};

export default Department;
