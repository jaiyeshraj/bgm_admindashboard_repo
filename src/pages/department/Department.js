import React, { useState, useRef, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './depatment.styles';
import { useHistory } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Grid } from '@material-ui/core';
import Multiselect from 'multiselect-react-dropdown';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';
import TranslationMessage from 'configs/translations/TranslationMessage';

import { AiOutlineEdit, AiOutlineDelete } from 'react-icons/ai';

//ROUTES
import { ADD_DEPARTMENT } from '../../routes/routes';

const Department = props => {
  const intl = useIntl();
  const history = useHistory();
  const [searchName, setSearchName] = useState(null);
  const dispatch = useDispatch();
  const getDeptList = useSelector(state => state.auth.getDeptList);
  console.log(getDeptList, 'getDeptList');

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
          value={searchName}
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

        <tbody className="table-body">
          {/* {getDeptList?.map(x => (
            <S.tr>
              <S.td>{x.name}</S.td>
              <S.td>{x.companyId}</S.td>
              <S.td>{x.departmentCode}</S.td>
              <S.td>
                <S.actionDiv>
                  <AiOutlineEdit style={{ marginRight: '16px' }} size={18} color={'#2196f3'} />
                  <AiOutlineDelete size={18} color={'#ff1931'} />
                </S.actionDiv>
              </S.td>
            </S.tr>
          ))} */}
        </tbody>
      </S.table>
    </Layout>
  );
};

export default Department;
