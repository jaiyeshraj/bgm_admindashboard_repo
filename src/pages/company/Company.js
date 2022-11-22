import React, { useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './company.styles';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';

import { AiOutlineEdit, AiOutlineDelete } from 'react-icons/ai';

//ROUTES
import { ADD_COMPANY } from '../../routes/routes';

const Company = () => {
  const intl = useIntl();
  const history = useHistory();
  const dispatch = useDispatch();
  const getCompanyList = useSelector(state => state.auth.getCompanyList);
  console.log('getCompanyList', getCompanyList);
  const names = ['Company Name', 'Company Logo', 'Company Code', 'Color Code', 'Actions'];

  const editCompany = editData => {
    history.push({ pathname: ADD_COMPANY, state: editData });
  };

  useEffect(() => {
    dispatch(AuthActions.listCompanyRequest());
  }, []);

  return (
    <Layout heading={intl.formatMessage({ id: 'company' })}>
      <S.buttonContainer>
        <S.button onClick={() => history.push(ADD_COMPANY)}>Add Company Details</S.button>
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
          {getCompanyList?.map(x => (
            <S.tr>
              <S.td>{x.name}</S.td>
              <S.td>{x.logo}</S.td>
              <S.td>{x.companyCode}</S.td>
              <S.td>{x.colorCode}</S.td>

              <S.td>
                <S.actionDiv>
                  <AiOutlineEdit style={{ marginRight: '16px' }} size={18} color={'#2196f3'} onClick={() => editCompany(x)} />
                  <AiOutlineDelete size={18} color={'#ff1931'} />
                </S.actionDiv>
              </S.td>
            </S.tr>
          ))}
        </tbody>
      </S.table>
    </Layout>
  );
};

export default Company;
